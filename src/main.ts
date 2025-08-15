import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { TransformInterceptor } from './transform/transform.interceptor'
import { HttpExceptionFilter } from './http-exception/http-exception.filter'
import { ValidationPipe } from '@nestjs/common'
async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.setGlobalPrefix('api')//路由缀

  app.useGlobalInterceptors(new TransformInterceptor()) //全局拦截器

  app.useGlobalFilters(new HttpExceptionFilter())//全局过滤器

  app.useGlobalPipes(new ValidationPipe())//DTO验证管道

  app.enableCors()//跨域

  await app.listen(process.env.PORT ?? 3000)//端口
}
bootstrap()
