import { useState,useCallback } from 'react';
import Child from './Child';
import { Input } from 'antd';
export default function UseCallbackChilds() {
    const [input, setInput] = useState('');
    const changeValue = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    }, []);
    const [user, setUser] = useState({
        name: 'dawei',
        age: 18,
    });
    const cb = useCallback(() => {
        console.log('callback');
    }, []);
    return (
        <div className="flex flex-col gap-2">
            <Input value={input} onChange={changeValue} />
            <Child cb={cb} user={user} />
            <p>父组件传到子组件的方法，不用callback会导致memo失效</p>
        </div>
    );
}