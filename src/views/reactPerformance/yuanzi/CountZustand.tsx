import { useStore } from '../../../store';

export default function CountZustand() {
    const count = useStore((state) => state.count);
    return <div>CountZustand 展示的值：{count}</div>;
}
