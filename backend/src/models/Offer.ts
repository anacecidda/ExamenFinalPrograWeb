import { DataTypes, type Model } from "sequelize"
import sequelizeConnection from "../conf/sequelize.connection.ts"

const sequelize = sequelizeConnection.getSequelize()

interface IOffer extends Model{
  id: number
  name: string
  code: string
  discountPercentage: number
  isUsed: boolean
}

const Offer = sequelize.define<IOffer>(
  "Offer",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    discountPercentage: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    isUsed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  { timestamps: true },
)

export default Offer
