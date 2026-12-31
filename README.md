## 11-原子化更新
1. layout/menu.tsx
```tsx
    const { collapsed, currentMenu, setCurrentMenu } = useStore();//非原子化
    // const collapsed = useStore((state) => state.collapsed);//原子化
    // const currentMenu = useStore((state) => state.currentMenu);//原子化
    // const setCurrentMenu = useStore((state) => state.setCurrentMenu);//原子化
```
2. 点击"CountZustand 展示的值",左侧menu更新（非原子化），改为原子化就不更新了