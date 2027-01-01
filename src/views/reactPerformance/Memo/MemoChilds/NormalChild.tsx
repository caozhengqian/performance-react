import { useRef } from 'react';

// 普通子组件：父组件重新渲染时，即使 props 没变也会跟着重渲染
export default function NormalChild() {
    const updateCount = useRef(0);
    updateCount.current += 1;
    console.log('普通子组件渲染了');
    return (
        <div className="flex items-center gap-2">
            <span>普通子组件</span>
            <span className="text-[12px] opacity-70">更新了 {updateCount.current} 次</span>
        </div>
    );
}
