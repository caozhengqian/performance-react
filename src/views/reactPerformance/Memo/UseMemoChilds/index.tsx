import { useState,useMemo } from 'react';
import { Button, Input } from 'antd';



export default function UseMemoChilds() {
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(10);

  const doubled = useMemo(() => {
    console.log('复杂计算了一次');
    return num * 2;
  }, [num]);

  return (
    <div>
      <Button onClick={() => setCount(c => c + 1)}>count不改变: {count}</Button><br/>
      <Button onClick={() => setNum(n => n + 1)}>num: {num}</Button>
      <span>doubled num: {doubled}</span>
      <p>不用doubled就要用doubled()</p>
      <p>doubled()，每次count改变时都要执行复杂计算</p>
    </div>
  );
}
