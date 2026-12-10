import jwt from 'jsonwebtoken'

export const requireAuth = (request, response, next) => {
  const authorization = request.headers.authorization

  if (!authorization?.startsWith('Bearer ')) {
    return response.status(401).json({ message: 'Authentication required' })
  }

  try {
    request.user = jwt.verify(authorization.slice(7), process.env.JWT_SECRET)
    next()
  } catch {
    response.status(401).json({ message: 'Invalid or expired token' })
  }
}
