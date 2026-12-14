import { intakeDb } from "./db";

export async function getSettings() {
  let row = await intakeDb.intakeSetting.findUnique({ where: { id: 1 } });
  if (!row) {
    row = await intakeDb.intakeSetting.create({ data: { id: 1 } });
  }
  return row;
}