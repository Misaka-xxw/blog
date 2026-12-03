import { spawn, spawnSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, readdirSync, realpathSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const worktree = path.resolve(root, '../blog-posts');
const source = path.join(worktree, 'source');
const posts = path.join(source, '_posts');
const imageExtension = /\.(?:png|jpe?g|bmp|tiff?)$/i;

function run(command, args, cwd = root) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} 执行失败（${result.status ?? result.signal}）`);
}

function connectPosts() {
  if (!existsSync(worktree)) {
    run('git', ['fetch', 'origin', 'posts:refs/remotes/origin/posts']);
    const hasBranch = spawnSync('git', ['show-ref', '--verify', '--quiet', 'refs/heads/posts'], { cwd: root }).status === 0;
    const branch = hasBranch ? [worktree, 'posts'] : ['--track', '-b', 'posts', worktree, 'origin/posts'];
    run('git', ['worktree', 'add', ...branch]);
  }
  const branch = spawnSync('git', ['branch', '--show-current'], { cwd: worktree, encoding: 'utf8' });
  const commonDir = cwd => spawnSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { cwd, encoding: 'utf8' }).stdout?.trim();
  if (branch.stdout?.trim() !== 'posts' || commonDir(worktree) !== commonDir(root) || !existsSync(posts)) {
    throw new Error(`需要当前仓库的 posts 工作树：${worktree}`);
  }
}

function hexo(...args) {
  const cli = path.join(root, 'node_modules/hexo/bin/hexo');
  if (!existsSync(cli)) throw new Error('请先在主目录运行 npm ci。');
  const link = path.join(root, 'source');
  if (!lstatSync(link, { throwIfNoEntry: false })) symlinkSync(source, link, 'junction');
  if (realpathSync(link) !== realpathSync(source)) throw new Error(`请先移开现有目录：${link}`);
  run(process.execPath, [cli, ...args]);
}

function* files(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* files(file);
    if (entry.isFile()) yield file;
  }
}

function inside(directory, file) {
  const relative = path.relative(directory, file);
  return relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

function rewriteReferences(markdown, file, converted) {
  const directory = path.dirname(file);
  const assetDirectory = file.slice(0, -path.extname(file).length);
  const destination = /(!?\]\(\s*<?|^\s*\[[^\]]+\]:\s*<?|\b(?:src|href)\s*=\s*["']|{%\s*asset_(?:img|path|link)\s+["']?)([^<>"')]{1,1024}?\.(?:png|jpe?g|bmp|tiff?))(?=[?#\s>'")%]|$)/gi;
  let fence;
  return markdown.split('\n').map(line => {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line.trimEnd());
    if (fence) {
      if (marker && marker[1].startsWith(fence) && !marker[2].trim()) fence = undefined;
      return line;
    }
    if (marker) {
      fence = marker[1];
      return line;
    }
    return line.replace(destination, (match, prefix, url) => {
      if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(url)) return match;
      let decoded;
      try { decoded = decodeURIComponent(url); } catch { return match; }
      const candidates = decoded.startsWith('/')
        ? [path.join(source, decoded.replace(/^\/blog(?=\/)/, ''))]
        : prefix.startsWith('{%') || (!decoded.includes('/') && inside(posts, file))
          ? [path.resolve(assetDirectory, decoded), path.resolve(directory, decoded)]
          : [path.resolve(directory, decoded), path.resolve(assetDirectory, decoded)];
      const original = candidates.find(candidate => existsSync(candidate));
      return original && converted.has(original.toLowerCase())
        ? prefix + url.replace(imageExtension, '.webp')
        : match;
    });
  }).join('\n');
}

function convertImages(folder) {
  const directory = realpathSync(path.resolve(source, folder.replace(/^"|"$/g, '')));
  if (!inside(realpathSync(source), directory)) throw new Error('请选择 posts 工作树 source 内的目录。');
  const images = [...files(directory)].filter(file => imageExtension.test(file));
  const converted = new Set();
  const outputs = new Set();
  for (const image of images) {
    const output = image.replace(imageExtension, '.webp');
    const key = output.toLowerCase();
    if (outputs.has(key) || existsSync(output)) throw new Error(`输出文件已存在或重名：${output}`);
    outputs.add(key);
  }

  const pending = [];
  try {
    for (const image of images) {
      const output = image.replace(imageExtension, '.webp');
      const temporary = `${output}.${process.pid}.tmp.webp`;
      pending.push({ temporary, output });
      run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-nostdin', '-n', '-i', image, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '85', temporary]);
      converted.add(image.toLowerCase());
    }
    for (const { temporary, output } of pending) renameSync(temporary, output);
  } catch (error) {
    for (const { temporary } of pending) {
      if (existsSync(temporary)) unlinkSync(temporary);
    }
    throw error;
  }

  let updated = 0;
  for (const file of files(source)) {
    if (!/\.md$/i.test(file)) continue;
    const original = readFileSync(file, 'utf8');
    const result = rewriteReferences(original, file, converted);
    if (result !== original) {
      writeFileSync(file, result);
      updated++;
    }
  }
  console.log(`已生成 ${converted.size} 张 WebP，更新 ${updated} 篇 Markdown。`);
}

function openPost(name) {
  const file = path.resolve(posts, /\.md$/i.test(name) ? name : `${name}.md`);
  if (!inside(posts, file) || !existsSync(file)) throw new Error(`找不到文章：${name}`);
  const editor = spawn('explorer.exe', [file], { detached: true, stdio: 'ignore' });
  editor.on('error', error => console.error(error.message));
  editor.unref();
}

async function main() {
  connectPosts();
  const [command, ...args] = process.argv.slice(2);
  if (command === 'webp' && args.length === 1) return convertImages(args[0]);
  if (command === 'new' && args.length) return hexo('new', 'post', '--', args.join(' '));
  if (command) throw new Error('用法：hexo.bat [new "文章标题" | webp "图片目录"]');

  const input = createInterface({ input: process.stdin, output: process.stdout });
  try {
    while (true) {
      console.log('\n[a] 列出文章  [n] 新建文章  [o] 打开文章  [w] 图片转 WebP 并替换引用');
      console.log('[c] 清理      [g] 生成      [s] 本地预览  [d] 推送已提交的文章  [i] 自定义命令  [e] 退出');
      const choice = (await input.question('请选择：')).trim().toLowerCase();
      try {
        switch (choice) {
          case 'a': console.log([...files(posts)].filter(file => /\.md$/i.test(file)).map(file => path.relative(posts, file)).join('\n')); break;
          case 'n': {
            const title = (await input.question('文章标题：')).trim();
            if (title) hexo('new', 'post', '--', title);
            break;
          }
          case 'o': openPost((await input.question('文章文件名：')).trim()); break;
          case 'w': {
            const folder = (await input.question('图片目录（绝对路径或相对于 source）：')).trim();
            if (folder) convertImages(folder);
            break;
          }
          case 'c': hexo('clean'); break;
          case 'g': hexo('generate'); break;
          case 's': hexo('server'); break;
          case 'd': run('git', ['push', 'origin', 'posts'], worktree); break;
          case 'i': run(process.env.ComSpec || 'cmd.exe', ['/d', '/c', await input.question('命令：')]); break;
          case 'e': return;
          default: console.log('无效的选项。');
        }
      } catch (error) {
        console.error(error.message);
      }
    }
  } finally {
    input.close();
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
