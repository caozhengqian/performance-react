import { memo, useRef } from 'react';

// memo 子组件：props 浅比较不变则跳过重渲染
const MemoChild = memo(() => {
    const updateCount = useRef(0);
    updateCount.current += 1;
    console.log('memo 子组件渲染');
    return (
        <div className="flex items-center gap-2">
            <span>memo 子组件</span>
            <span className="text-[12px] opacity-70">更新了 {updateCount.current} 次</span>
        </div>
    );
});

export default MemoChild;
