const db = require('../database/users.db')

class User {
  static create({ id, fullName, email, passwordHash }) {
    const stmt = db.prepare(`
      INSERT INTO users (id, fullName, email, passwordHash, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, datetime('now'), datetime('now'))
    `)
    stmt.run(id, fullName, email, passwordHash)
    return this.findByEmail(email)
  }

  static findByEmail(email) {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?')
    return stmt.get(email)
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?')
    return stmt.get(id)
  }

  static updateOtp(email, otpCode) {
    const stmt = db.prepare(`
      UPDATE users SET otpCode = ?, otpVerified = 0, updatedAt = datetime('now')
      WHERE email = ?
    `)
    stmt.run(otpCode, email)
  }

  static verifyOtp(email, otpCode) {
    const user = this.findByEmail(email)
    if (!user) return false
    if (user.otpCode !== otpCode) return false

    const stmt = db.prepare(`
      UPDATE users SET otpVerified = 1, otpCode = NULL, updatedAt = datetime('now')
      WHERE email = ?
    `)
    stmt.run(email)
    return true
  }

  static enableTotp(email) {
    const stmt = db.prepare(`
      UPDATE users SET totpEnabled = 1, updatedAt = datetime('now')
      WHERE email = ?
    `)
    stmt.run(email)
  }

  static updatePassword(email, passwordHash) {
    const stmt = db.prepare(`
      UPDATE users SET passwordHash = ?, updatedAt = datetime('now')
      WHERE email = ?
    `)
    stmt.run(passwordHash, email)
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM users WHERE id = ?')
    stmt.run(id)
  }
}

module.exports = User
