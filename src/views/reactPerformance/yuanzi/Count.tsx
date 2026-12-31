import { useCountStore } from '../../../store/countStore';

export default function Count() {
    const count = useCountStore((state) => state.count);
    return <div>Count（独立store）展示的值：{count}</div>;
}
