import { defu } from "defu";

export function mergeLeftProps(_props: any, ..._restProps: any[]) {
  if (!_props) {
    return defu(_props, ..._restProps);
  }

  const keys = new Set(Object.keys(_props).concat("class", "style"));

  const restPropsFilter = _restProps.map((item) =>
    !item
      ? item
      : Object.keys(item)
          .filter((key) => (keys.has(key) || key.match(/^(on[A-Z])/)) && isNaN(_props[key]))
          .reduce((acc, key) => {
            acc[key] = item[key];
            return acc;
          }, {} as any),
  );

  return defu(_props, ...restPropsFilter);
}
