import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const currentDirectory = path.dirname(fileURLToPath(import.meta.url))
const usersFile = path.resolve(currentDirectory, '../data/users.json')

const readUsers = async () => {
  try {
    const content = await fs.readFile(usersFile, 'utf8')
    return JSON.parse(content)
  } catch {
    return []
  }
}

const writeUsers = async (users) => {
  await fs.mkdir(path.dirname(usersFile), { recursive: true })
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2))
}

const createToken = (user) => jwt.sign(
  { id: user.id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
)

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
})

export const signup = async (request, response, next) => {
  try {
    const { name, email, password } = request.body

    if (!name?.trim() || !email?.trim() || !password) {
      return response.status(400).json({ message: 'Name, email and password are required' })
    }

    if (password.length < 6) {
      return response.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const users = await readUsers()

    if (users.some((user) => user.email === normalizedEmail)) {
      return response.status(409).json({ message: 'An account with this email already exists' })
    }

    const user = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: await bcrypt.hash(password, 12),
      createdAt: new Date().toISOString(),
    }

    users.push(user)
    await writeUsers(users)

    return response.status(201).json({
      message: 'Account created successfully',
      token: createToken(user),
      user: publicUser(user),
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (request, response, next) => {
  try {
    const { email, password } = request.body

    if (!email?.trim() || !password) {
      return response.status(400).json({ message: 'Email and password are required' })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const users = await readUsers()
    const user = users.find((item) => item.email === normalizedEmail)

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return response.status(401).json({ message: 'Invalid email or password' })
    }

    return response.json({
      message: 'Login successful',
      token: createToken(user),
      user: publicUser(user),
    })
  } catch (error) {
    next(error)
  }
}

export const getProfile = async (request, response, next) => {
  try {
    const users = await readUsers()
    const user = users.find((item) => item.id === request.user.id)

    if (!user) {
      return response.status(404).json({ message: 'User not found' })
    }

    response.json({ user: publicUser(user) })
  } catch (error) {
    next(error)
  }
}
