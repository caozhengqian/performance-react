import { useCountStore } from '../../../store/countStore';

export default function Count() {
    const count = useCountStore((state) => state.count);
    return <div>Count：{count}</div>;
}
