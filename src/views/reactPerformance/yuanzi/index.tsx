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

            <div className="mb-4 flex items-center gap-3">
                <CountReact count={count} />
                <Button type="primary" onClick={() => setCount((c) => c + 1)}>
                    React +1
                </Button>
            </div>

            <div className="mb-4 flex items-center gap-3">
                <CountZustand />
                <Button type="primary" onClick={increment}>
                    与menu菜单公用Store +1
                </Button>
            </div>
            <div className="flex items-center gap-3">
                <Count />
                <Button type="primary" onClick={incrementCount}>
                    独立Store +1
                </Button>
            </div>
            
        </div>
    );
}
