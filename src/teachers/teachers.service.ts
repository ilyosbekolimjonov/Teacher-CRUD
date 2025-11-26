import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateTeacherDto } from './dto/create-teacher.dto'
import { UpdateTeacherDto } from './dto/update-teacher.dto'

import * as fs from 'fs'
import * as path from 'path'

@Injectable()
export class TeachersService {
  private dbPath = path.join(process.cwd(), 'data.json')

  private readDB() {
    const data = fs.readFileSync(this.dbPath, 'utf-8')
    return JSON.parse(data)
  }

  private writeDB(data: any) {
    fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2))
  }

  create(dto: CreateTeacherDto) {
    const db = this.readDB()

    const newTeacher = {
      id: Date.now(),
      ...dto,
    }

    db.push(newTeacher)
    this.writeDB(db)

    return newTeacher
  }

  findAll() {
    return this.readDB()
  }

  findOne(id: number) {
    const db = this.readDB()
    const teacher = db.find((t) => t.id === id)

    if (!teacher) throw new NotFoundException('Teacher topilmadi')

    return teacher
  }

  update(id: number, dto: UpdateTeacherDto) {
    const db = this.readDB()
    const index = db.findIndex((t) => t.id === id)

    if (index === -1) throw new NotFoundException('Teacher topilmadi')

    db[index] = { ...db[index], ...dto }
    this.writeDB(db)

    return db[index]
  }

  remove(id: number) {
    const db = this.readDB()
    const index = db.findIndex((t) => t.id === id)

    if (index === -1) throw new NotFoundException('Teacher topilmadi')

    db.splice(index, 1)
    this.writeDB(db)

    return { message: 'Teacher muvaffaqiyatli o\'chirildi' }
  }
}
