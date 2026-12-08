import type { Request, Response } from "express"
import Offer from "../models/Offer.ts"
import { error } from "node:console"

type CodeGenerator = () => string

export class OfferController {
  constructor(private readonly generateCode: CodeGenerator) {}

  public createOffer = async (req: Request, res: Response) => {
    try {
      const { name, discountPercentage } = req.body ?? {}

      if (
        typeof name !== "string" ||
        name.trim().length === 0 ||
        typeof discountPercentage !== "number" ||
        !Number.isFinite(discountPercentage) ||
        discountPercentage < 0 ||
        discountPercentage > 100
      ) {
        return res.status(400).json({ message: "invalid offer data" })
      }

      const offer = await Offer.create({
        name: name.trim(),
        code: this.generateCode(),
        discountPercentage,
        isUsed: false,
      })

      return res.status(201).json({
        id: offer.id,
        name: offer.name,
        code: offer.code,
        discountPercentage: offer.discountPercentage,
        isUsed: offer.isUsed,
      })
    } catch (error) {
      console.log("internal server error" + error)
      return res.status(500).json({ message: "internal server error" })
    }
  }

  public getOffers = async (req: Request, res: Response) => {
    try{
      const offers = await Offer.findAll({
        where: { isUsed: false},
        order: [["id", "ASC"]],
        attributes: ["id", "name", "code", "discountPercentage", "isUsed"],
      })

      return res.status(200).json(offers)
    } catch (error) {
      console.log("internal server error" + error)
      return res.status(500).json({message: "internal server error"})
    }
  }

}
