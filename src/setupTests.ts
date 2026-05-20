// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";

jest.mock("framer-motion", () => {
  const React = require("react");
  const motionProxy = new Proxy(
    {},
    {
      get: (_target: object, prop: string) =>
        React.forwardRef(
          ({ children, ...props }: { children?: React.ReactNode }, ref: React.Ref<HTMLElement>) => {
            const {
              initial,
              animate,
              exit,
              whileHover,
              whileInView,
              whileTap,
              transition,
              viewport,
              ...rest
            } = props as Record<string, unknown>;
            return React.createElement(prop, { ...rest, ref }, children);
          }
        ),
    }
  );
  return {
    motion: motionProxy,
    AnimatePresence: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: 0 }),
    useTransform: () => 0,
  };
});
