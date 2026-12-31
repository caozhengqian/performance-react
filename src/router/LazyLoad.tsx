import { Suspense } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { Spin } from 'antd';

export const lazyLoad = (Component: ComponentType): ReactNode => {
    return (
        <Suspense
            fallback={
                <Spin
                    size="small"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}
                />
            }
        >
            <Component />
        </Suspense>
    );
};
