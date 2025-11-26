import { NestFactory } from '@nestjs/core'
import { TeachersModule } from './teachers/teachers.module'

async function bootstrap() {
  const app = await NestFactory.create(TeachersModule)
  await app.listen(process.env.PORT ?? 3000)
}
bootstrap()
