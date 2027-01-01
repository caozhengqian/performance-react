import { memo, useCallback, useMemo, useState } from 'react';
import { Button } from 'antd';
import MemoChilds from './MemoChilds';
import UseMemoChilds from './UseMemoChilds';
import UseCallbackChilds from './UseCallbackChilds';

/* ---------------- 2. useMemo ----------------
 * 缓存「计算结果的引用」。依赖不变时复用上次结果，避免重复的昂贵计算。
 */
let expensiveTimes = 0; // 统计昂贵计算执行次数
function expensiveCompute(n: number) {
    expensiveTimes += 1;
    console.log(`💸 执行昂贵计算，第 ${expensiveTimes} 次`);
    let sum = 0;
    for (let i = 0; i < 20000000; i += 1) sum += i;
    return n * 10 + (sum % 10);
}

function UseMemoDemo() {
    const [count, setCount] = useState(0);
    const [num, setNum] = useState(1);

    // 不 memo：每次渲染都重新计算
    const normal = expensiveCompute(num);
    // memo：仅当 num 变化时才重新计算
    const memoized = useMemo(() => expensiveCompute(num), [num]);

    return (
        <div className="flex flex-col gap-2">
            <div className="flex gap-2">
                <Button onClick={() => setCount((c) => c + 1)}>触发重渲染（count={count}）</Button>
                <Button onClick={() => setNum((n) => n + 1)}>修改依赖 num={num}</Button>
            </div>
            <span>不 useMemo：{normal}（每次渲染都算）</span>
            <span>useMemo：{memoized}（num 不变则复用）</span>
            <p className="text-[12px] opacity-60">
                只点「触发重渲染」时 num 不变，useMemo 版本不会重复执行昂贵计算（看控制台）。
            </p>
        </div>
    );
}

/* ---------------- 3. useCallback ----------------
 * 缓存「函数的引用」。配合 memo 子组件，避免因父组件重渲染产生新函数引用导致子组件重渲染。
 */
const CallbackChild = memo(({ label, onClick }: { label: string; onClick: () => void }) => (
    <div className="flex items-center gap-2">
        <Button size="small" onClick={onClick}>
            {label} count+1
        </Button>
    </div>
));

function UseCallbackDemo() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    // 每次渲染都创建新函数 → memo 子组件 props 变了 → 重渲染
    const normalCallback = () => setCount((c) => c + 1);
    // 引用稳定 → memo 子组件 props 未变 → 跳过重渲染
    const stableCallback = useCallback(() => setCount((c) => c + 1), []);

    return (
        <div className="flex flex-col gap-2">
            <Button onClick={() => setText((t) => t + '·')}>修改 text 触发父组件渲染（count={count}）{text}</Button>
            <CallbackChild label="普通回调" onClick={normalCallback} />
            <CallbackChild label="useCallback 回调" onClick={stableCallback} />
            <p className="text-[12px] opacity-60">
                点击「修改 text」后父组件重渲染：普通回调引用每次都是新的，子组件重渲染；useCallback 引用不变，子组件跳过。
            </p>
        </div>
    );
}

export default function Memo() {
    return (
        <div className="p-5 bg-[var(--dark-bg-color)] text-[var(--dark-color)]">
            <h2 className="mb-4">Memo、useMemo、useCallback</h2>

            <div className="mb-4 rounded-lg bg-[var(--dark-card-bg-color)] p-4">
                <h3 className="mb-2">1. React.memo</h3>
                <MemoChilds />
            </div>

            <div className="mb-4 rounded-lg bg-[var(--dark-card-bg-color)] p-4">
                <h3 className="mb-2">2. useMemo</h3>
                <UseMemoChilds />
            </div>

            <div className="rounded-lg bg-[var(--dark-card-bg-color)] p-4">
                <h3 className="mb-2">3. useCallback</h3>
                <UseCallbackChilds />
            </div>
        </div>
    );
}
