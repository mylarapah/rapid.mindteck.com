class UserModel {
  constructor(data = {}) {
    this.id = data.id || null
    this.fullName = data.full_name || data.fullName || ''
    this.workEmail = data.work_email || data.email || ''
    this.passwordHash = data.password_hash || data.passwordHash || ''
    this.createdAt = data.created_at || data.createdAt || new Date().toISOString()
    this.updatedAt = data.updated_at || data.updatedAt || new Date().toISOString()
    this.lastLogin = data.last_login || data.lastLogin || null
    this.isActive = data.is_active !== undefined ? data.is_active : (data.isActive !== undefined ? data.isActive : true)
  }

  toJSON() {
    return {
      id: this.id,
      full_name: this.fullName,
      work_email: this.workEmail,
      password_hash: this.passwordHash,
      created_at: this.createdAt,
      updated_at: this.updatedAt,
      last_login: this.lastLogin,
      is_active: this.isActive,
    }
  }

  toSafeJSON() {
    return {
      id: this.id,
      full_name: this.fullName,
      work_email: this.workEmail,
      created_at: this.createdAt,
      last_login: this.lastLogin,
      is_active: this.isActive,
    }
  }

  static fromDatabaseRow(row) {
    return new UserModel({
      id: row.id,
      full_name: row.full_name,
      work_email: row.work_email,
      password_hash: row.password_hash,
      created_at: row.created_at,
      updated_at: row.updated_at,
      last_login: row.last_login,
      is_active: row.is_active,
    })
  }

  static validate(userData) {
    const errors = []
    if (!userData.email && !userData.work_email) {
      errors.push('Work email is required')
    }
    if (!userData.password && !userData.password_hash) {
      errors.push('Password is required')
    }
    if (!userData.full_name && !userData.fullName) {
      errors.push('Full name is required')
    }
    return errors
  }
}

export default UserModel
