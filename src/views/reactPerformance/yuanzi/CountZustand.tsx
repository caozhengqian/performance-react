import { useStore } from '../../../store';

export default function CountZustand() {
    const count = useStore((state) => state.count);
    return <div>Count：{count}</div>;
}
