import { memo } from 'react';
interface Props {
    user: {
        name: string;
        age: number;
    };
    cb: () => void;
}
const Child = memo((props: Props) => {
    console.log('render child');
    return (
        <>
            <div>{props.user.name}</div>
            <div>{props.user.age}</div>
        </>
    );
})
export default Child;