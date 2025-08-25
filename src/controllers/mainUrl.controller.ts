import { PrismaClient } from "../../generated/prisma"
import { Request, Response } from "express"

const mainUrl = new PrismaClient().mainUrl

const DOMAIN = "http://localhost:3333"

export const createMainUrl = async (req: Request, res: Response) => {
  const { longUrl, alias } = req.body
  console.log(longUrl)

  const shortUrl = `${DOMAIN}/${alias}`

  try {
    const newShortUrl = mainUrl.create({
      data: {
        shortUrl,
        longUrl,
        code: alias
      }
    })

    res.status(201).json(newShortUrl)
  } catch (error) {
    res.status(500).json({ error: "Error in Short Url creation" })
  }
}

export const redirectUrl = async (req: Request, res: Response) => {
  const { url } = req.params
  console.log("urlCode", url)
  try {
    const longUrl = await mainUrl.findFirst({
      where: {
        code: url
      },
      select: {
        longUrl: true
      }
    })

    // res.redirect(301, longUrl?.longUrl as string)
    console.log("longUrl", longUrl)
    res.status(200).json(longUrl)
  } catch (e) {
    res.status(500).json({ error: "Error in Short Url search" })
  }
}
