import fs from 'node:fs';
import postcss from 'postcss';
const root = postcss.parse(fs.readFileSync('dist/assets/index-CQDeI7A3.css', 'utf8'));
function format(container, depth = 0) {
  container.nodes?.forEach(node => {
    node.raws.before = '\n' + '  '.repeat(depth);
    if (node.type === 'decl') node.raws.between = ': ';
    if (node.type === 'rule' || node.type === 'atrule') {
      node.raws.between = ' ';
      node.raws.after = '\n' + '  '.repeat(depth);
      node.raws.semicolon = true;
      format(node, depth + 1);
    }
  });
}
format(root);
fs.writeFileSync('src/index.css', root.toString().trim() + '\n');
