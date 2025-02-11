# Development

## First setup

### Run dev
```
yarn dev:prepare
yarn dev
```

### Run docs
```
yarn docs
```


Can't resolve '../styles/index.css'
- Kiểm tra lại đường dẫn css của những file vừa tạo

[@vue/compiler-sfc] Failed to resolve extends base type
- Kiểm tra lại đường dẫn imports.
- Kiểm tra lại đường dẫn ở index.d.ts

Regex thay css selector.
Find:     (data)-(ui)~="(.\w+)-
Replace:  $2-$3="
