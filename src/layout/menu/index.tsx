import { Menu } from 'antd';
import { UserOutlined, UsergroupDeleteOutlined, HomeOutlined, ThunderboltOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { useStore } from '../../store';
import { useNavigate } from 'react-router-dom';
import LogoImg from '../../assets/vite.svg';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
    { key: '/dashboard', icon: <HomeOutlined />, label: '技术概览' },
        {
        key: '/reactPerformance',
        label: '性能',
        icon: <UsergroupDeleteOutlined />,
        children: [
            { key: '/yuanzi', label: '原子化', icon: <UserOutlined /> },
            { key: '/Memo', label: 'Memo', icon: <ThunderboltOutlined /> },
            // { key: '/menuList', label: '菜单管理', icon: <MailOutlined /> },
            // { key: '/roleList', label: '角色管理', icon: <SolutionOutlined /> },
            // { key: '/deptList', label: '部门管理', icon: <LaptopOutlined /> },
            // { key: '/source', label: '错误回溯', icon: <WarningTwoTone twoToneColor="#eb2f96" /> },
            // { key: '/monitor', label: '实时监控', icon: <FundTwoTone /> },
            // { key: '/captureAI', label: '防御AI攻击', icon: <InsuranceTwoTone /> },
            // { key: '/trapAI', label: '陷阱捕捉AI', icon: <DownSquareTwoTone /> },
        ],
    },
    {
        key: '/reactAPI',
        label: 'reactAPI',
        icon: <UsergroupDeleteOutlined />,
        children: [
            // { key: '/userList', label: '用户列表', icon: <UserOutlined /> },
            // { key: '/menuList', label: '菜单管理', icon: <MailOutlined /> },
            // { key: '/roleList', label: '角色管理', icon: <SolutionOutlined /> },
            // { key: '/deptList', label: '部门管理', icon: <LaptopOutlined /> },
            // { key: '/source', label: '错误回溯', icon: <WarningTwoTone twoToneColor="#eb2f96" /> },
            // { key: '/monitor', label: '实时监控', icon: <FundTwoTone /> },
            // { key: '/captureAI', label: '防御AI攻击', icon: <InsuranceTwoTone /> },
            // { key: '/trapAI', label: '陷阱捕捉AI', icon: <DownSquareTwoTone /> },
        ],
    },
];

const SiderMenu = () => {
    console.log('layout/menu/index.tsx被执行了');
    
    const navigate = useNavigate();
    const { collapsed, currentMenu, setCurrentMenu } = useStore();
    // const collapsed = useStore((state) => state.collapsed);
    // const currentMenu = useStore((state) => state.currentMenu);
    // const setCurrentMenu = useStore((state) => state.setCurrentMenu);
    const menuClick = ({ key }: { key: string }) => {
        navigate(key);
        setCurrentMenu(key);
    };
    return (
        <div className="bg-[var(--dark-logo-color)] h-screen">
            <div className="flex items-center text-base bg-[var(--dark-logo-color)] text-white h-[50px] leading-[50px] cursor-pointer">
                <img src={LogoImg} className="w-8 h-8 mx-4" alt="" />
                {collapsed ? '' : <span>react性能</span>}
            </div>
            <Menu
                defaultSelectedKeys={[currentMenu]}
                defaultOpenKeys={['/user']}
                mode="inline"
                theme="dark"
                onClick={menuClick}
                inlineCollapsed={collapsed}
                items={items}
            />
        </div>
    );
};

export default SiderMenu;
