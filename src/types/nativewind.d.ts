declare module 'nativewind/styled' {
  import { ComponentType } from 'react';
  import { ViewStyle, TextStyle, ImageStyle } from 'react-native';

  export function styled<T extends ComponentType<any>>(
    Component: T
  ): T & {
    (props: any & { className?: string }): JSX.Element;
  };
}

declare module 'nativewind' {
  export * from 'nativewind/styled';
}
