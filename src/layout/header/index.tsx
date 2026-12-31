import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import { Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';
import { useStore } from '../../store';

export default function NavHeader() {
    const collapsed = useStore((state) => state.collapsed);
    const updateCollapsed = useStore((state) => state.updateCollapsed);

    const items: MenuProps['items'] = [
        {
            key: 'email',
            label: '邮箱：dawei@gami.com',
        },
        {
            key: 'logout',
            label: '退出',
        },
    ];
    const onClick = ({ key }: { key: string }) => {
        if (key === 'logout') {
            // 退出登录
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
    };
    const toggleCollapsed = () => {
        updateCollapsed();
    };
    return (
        <div className="flex justify-between items-center h-[50px] px-5 bg-[var(--dark-bg-color)] text-[var(--dark-color)]">
            <div className="flex items-center">
                <Button
                    type="text"
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    onClick={toggleCollapsed}
                    style={{
                        fontSize: '16px',
                        width: 64,
                        height: 64,
                    }}
                />
            </div>
            <div>
                <Dropdown menu={{ items, onClick }} trigger={['click']}>
                    <span className="cursor-pointer text-[var(--dark-color)]">张三</span>
                </Dropdown>
            </div>
        </div>
    );
}
