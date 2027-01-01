import { useState } from 'react';
import { Button } from 'antd';
import NormalChild from './NormalChild';
import MemoChild from './MemoChild';
export default function MemoChilds() {
    const [count, setCount] = useState(0);
    return (
        <div className="flex flex-col gap-2">
            <Button type="primary" onClick={() => setCount((c) => c + 1)}>
                父组件 count +1（当前 {count}）
            </Button>
            <NormalChild/>
            <MemoChild/>
            <p className="text-[12px] opacity-60">
                点击按钮后父组件重渲染：普通子组件跟着重渲染，memo 子组件因 value 未变而跳过。
            </p>
        </div>
    );
}