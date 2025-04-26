import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'fs'
import { basename, dirname, resolve } from 'path'
import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({

  hooks: {
    // Hook này sẽ chạy sau khi quá trình build chính hoàn tất
    'build:before': async (ctx) => {
      console.log('✅ Module build xong! Đang chạy tác vụ sau build...')

      const root = ctx.options.rootDir
      const componentsPath = resolve(root, 'src/runtime/components')

      readdirSync(componentsPath, { recursive: true, withFileTypes: true })
        .filter(file => file.isFile())
        .forEach((file) => {
          if (basename(file.parentPath) === 'Base') {
            return
          }
          const component = resolve(file.parentPath, file.name)
          const target = resolve(dirname(file.parentPath), 'Base', basename(file.parentPath))

          if (!existsSync(target)) {
            console.log(`Tạo thư mục ${target}`)
            mkdirSync(target, { recursive: true })
          }

          let code = readFileSync(component, 'utf-8')
          code = code.replace(/useDefaults\(['"].*['"]\)/g, '{}')
          writeFileSync(resolve(target, file.name), code, 'utf-8')
        })
    },
  },
})
