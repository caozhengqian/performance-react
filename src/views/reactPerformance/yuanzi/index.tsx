import { useState } from 'react';
import { Button } from 'antd';
import CountReact from './CountReact';
import CountZustand from './CountZustand';
import Count from './Count';
import { useStore } from '../../../store';
import { useCountStore } from '../../../store/countStore';

export default function YuanZi() {
    const [count, setCount] = useState(0);
    const increment = useStore((state) => state.increment);
    const incrementCount = useCountStore((state) => state.increment);

    return (
        <div className="p-5 bg-[var(--dark-bg-color)] text-[var(--dark-color)]">
            <h2 className="mb-4">原子化状态管理</h2>

            <div className="mb-4 flex items-center gap-4 rounded-lg bg-[var(--dark-card-bg-color)] p-4">
                <span className="w-36 shrink-0">react组件</span>
                <CountReact count={count} />
                <Button type="primary" onClick={() => setCount((c) => c + 1)}>
                    count +1
                </Button>
            </div>

            <div className="mb-4 flex items-center gap-4 rounded-lg bg-[var(--dark-card-bg-color)] p-4">
                <span className="w-36 shrink-0">与menu共用store</span>
                <CountZustand />
                <Button type="primary" onClick={increment}>
                    count +1
                </Button>
            </div>

            <div className="flex items-center gap-4 rounded-lg bg-[var(--dark-card-bg-color)] p-4">
                <span className="w-36 shrink-0">单独store文件</span>
                <Count />
                <Button type="primary" onClick={incrementCount}>
                    count +1
                </Button>
            </div>
            
        </div>
    );
}
