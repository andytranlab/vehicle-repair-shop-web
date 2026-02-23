import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import PropTypes from 'prop-types';

import GoongMap from '@/src/components/map/GoongMap.jsx';
import Stations from '@/src/components/pages/Home/Stations';
import TopServices from '@/src/components/pages/Home/TopServices';
import configs from '@/src/configs';
import useUser from '@/src/hooks/useUser.js';
import Header from '@/src/layouts/components/header';

function HomeLayout({ children }) {
    const user = useUser();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || !navigate) {
            return;
        }

        if (user.user.role === configs.USER_ROLES.admin) {
            navigate(configs.routes.admin.dashboard.statistics);
        }
    }, [user, navigate]);

    return (
        <div className='min-h-screen w-full bg-gradient-to-br from-primary-light via-light-gray to-white px-1 py-4 md:px-4'>
            <Header className='mb-4 flex h-[70px] w-full items-center justify-between gap-x-4 rounded-2xl bg-white/90 px-4 py-2 shadow-lg' />
            <div className='flex flex-row gap-4'>
                <div className='sticky top-8 hidden h-fit w-56 lg:block xl:w-64'>
                    <div className='mb-6 rounded-2xl bg-white/80 p-3 shadow-xl'>
                        <Stations />
                    </div>
                    <div className='rounded-2xl bg-white/80 p-3 shadow-xl'>
                        <TopServices />
                    </div>
                </div>
                <div className='min-w-0 flex-1'>
                    {children}
                    <div className='mt-10'>
                        <p className='mb-4 inline-block rounded-xl bg-primary px-4 py-2 text-lg font-bold text-white shadow-md'>
                            Giới thiệu cửa hàng
                        </p>
                        <div className='mt-4 grid h-[350px] w-full grid-cols-1 gap-3 overflow-hidden md:grid-cols-3'>
                            <div className='h-full md:col-span-2'>
                                <img
                                    src='https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/10/15/1105357/311251702_4781739143.jpg'
                                    alt='Ảnh bìa'
                                    className='h-full w-full rounded-2xl object-cover shadow-md'
                                />
                            </div>
                            <div className='grid h-full grid-rows-3 gap-3 md:col-span-1'>
                                <img
                                    src='https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/10/15/1105357/311251702_4781739143.jpg'
                                    alt=''
                                    className='h-full w-full rounded-2xl object-cover shadow-md'
                                />
                                <img
                                    src='https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/10/15/1105357/311251702_4781739143.jpg'
                                    alt=''
                                    className='h-full w-full rounded-2xl object-cover shadow-md'
                                />
                                <img
                                    src='https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/10/15/1105357/311251702_4781739143.jpg'
                                    alt=''
                                    className='h-full w-full rounded-2xl object-cover shadow-md'
                                />
                            </div>
                        </div>
                    </div>
                    <div className='my-16 flex flex-col gap-y-8 text-center'>
                        <h1 className='text-2xl font-bold lg:text-3xl'>
                            Địa chỉ trụ sở chính
                        </h1>
                        <GoongMap
                            className='h-80 w-full rounded-2xl bg-primary shadow-lg'
                            originPoint={[
                                106.62383478787928, 10.822608284821372,
                            ]}
                        />
                    </div>
                </div>
            </div>
            <ToastContainer
                position='bottom-right'
                autoClose={5000}
                limit={5}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss={false}
                draggable={false}
                pauseOnHover
                theme='colored'
            />
        </div>
    );
}

HomeLayout.propTypes = {
    children: PropTypes.node,
};

export default HomeLayout;
