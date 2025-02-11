import * as ts from 'typescript'

export default function transformer(program: ts.Program): ts.TransformerFactory<ts.SourceFile> {
  console.log('Transformer is running!') // Thêm dòng này

  return (context: ts.TransformationContext) => (sourceFile: ts.SourceFile) => {
    // Duyệt qua tất cả các node trong file
    const visitor = (node: ts.Node): ts.Node => {
      // Kiểm tra xem node có phải là interface declaration không
      if (ts.isInterfaceDeclaration(node)) {
        // Lấy tên interface
        const interfaceName = node.name.text

        // Lấy các property của interface
        const properties = node.members.filter(ts.isPropertySignature).map((property: ts.PropertySignature) => {
          const propertyName = property.name.getText()
          const propertyType = property.type?.getText() || 'any'
          return { name: propertyName, type: propertyType }
        })

        // In thông tin interface ra console
        console.log(`Interface: ${interfaceName}`)
        console.log(JSON.stringify(properties, null, 2))
      }

      // Tiếp tục duyệt các node con
      return ts.visitEachChild(node, visitor, context)
    }

    return ts.visitNode(sourceFile, visitor)
  }
}
