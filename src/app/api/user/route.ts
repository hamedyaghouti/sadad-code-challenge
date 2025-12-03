import { NextResponse } from "next/server";
import { Gender } from "@/types/gender";
import Ajv, { JSONSchemaType } from "ajv";
import { User } from "@/types/user";

const schema: JSONSchemaType<Omit<User, "id">> = {
  type: "object",
  properties: {
    firstName: { type: "string" },
    lastName: { type: "string" },
    email: { type: "string" },
    age: { type: "number", minimum: 1 },
    gender: { type: "string", enum: Object.values(Gender) },
    occupation: { type: "string" },
    country: { type: "string" },
    city: { type: "string" },
    detailedAddress: { type: "string" },
  },
  required: [
    "firstName",
    "lastName",
    "email",
    "age",
    "gender",
    "occupation",
    "country",
    "city",
    "detailedAddress",
  ],
  additionalProperties: false,
};

const ajv = new Ajv();
const validate = ajv.compile(schema);

export async function POST(request: Request) {
  const body = await request.json();

  const isValid = validate(body);
  if (!isValid) {
    return NextResponse.json({ errors: validate.errors }, { status: 400 });
  }

  return NextResponse.json(
    { data: { ...body, id: `user_${Date.now()}` } },
    { status: 201 }
  );
}
