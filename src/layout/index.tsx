import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import NavHeader from './header';
import Footer from './footer';
import SiderMenu from './menu';
import { useStore } from '../store';

const { Sider } = Layout;

export default function LayoutCon() {
    const collapsed = useStore((state) => state.collapsed);

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed}>
                <SiderMenu />
            </Sider>
            <Layout>
                <NavHeader />
                <div className="bg-[var(--dark-home-bg-color)] p-5 overflow-auto h-[calc(100vh-90px)]">
                    <div className="min-h-[calc(100vh-200px)]">
                        <Outlet />
                    </div>
                    <Footer />
                </div>
            </Layout>
        </Layout>
    );
}
