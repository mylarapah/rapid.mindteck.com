# RAPID Database Layer

## Overview
This directory contains the database configuration, models, and schema definitions for the RAPID platform's authentication system.

## Structure
```
database/
├── config/
│   └── database.js        # Database connection configuration
├── models/
│   └── UserModel.js       # User data model with serialization
├── schema/
│   └── userSchema.sql     # PostgreSQL schema definition
└── README.md              # This file
```

## Configuration
Database connection is configured via environment variables:
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 5432)
- `DB_NAME` - Database name (default: rapid_auth)
- `DB_USER` - Database user (default: rapid_admin)
- `DB_PASSWORD` - Database password

## Schema
The `userSchema.sql` defines three tables:
1. **users** - Core user accounts with hashed passwords
2. **sessions** - Authentication session tokens
3. **password_resets** - Password reset tokens

## Model
`UserModel` provides:
- Construction from raw data or database rows
- `toJSON()` for full serialization
- `toSafeJSON()` for client-safe data (excludes password hash)
- `fromDatabaseRow()` for hydrating from query results
- `validate()` for input validation

## Integration
This database layer is designed to work with:
- PostgreSQL (primary)
- The `authApi.js` API client for HTTP requests
- The `authService.js` mock service (for development)
- The `AuthContext` React context for session management

## Security
- Passwords are hashed using bcrypt (when integrated) or a mock hash in development
- Session tokens are stored with expiration dates
- Password reset tokens are single-use with time limits
- All timestamps use UTC
