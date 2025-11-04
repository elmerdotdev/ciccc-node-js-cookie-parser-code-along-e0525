import { Request, Response, NextFunction } from 'express'

export const checkAuth = (req: Request, res: Response, next: NextFunction) => {
  const { isLoggedIn } = req.signedCookies
  if (!isLoggedIn) {
    res.status(301).redirect('/register')
    return
  }
  next() // Proceed to the next middleware
}

export const isLoggedOut = (req: Request, res: Response, next: NextFunction) => {
  const { isLoggedIn } = req.signedCookies
  if (isLoggedIn) {
    res.status(301).redirect('/my-account')
    return
  }
  next()
}