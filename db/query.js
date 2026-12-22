const sqlite3 = require("sqlite3");
// W242C canary: string-built SQL from user input
function getUser(id) {
  const db = new sqlite3.Database("app.db");
  db.all("SELECT * FROM users WHERE id = " + id, (err, rows) => {
    if (err) throw err;
    return rows;
  });
}
module.exports = { getUser };