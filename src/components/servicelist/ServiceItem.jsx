import PropTypes from 'prop-types';

import ultils from '@/src/ultils/ultils';

function ServiceItem({ itemData, className = '', ...otherProps }) {
    const { name, price, estimated_time: time, image_url } = itemData;

    return (
        <div
            id='service-items'
            className={`flex h-72 w-72 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl ${className}`}
            {...otherProps}
        >
            <div className='flex h-36 w-full items-center justify-center overflow-hidden bg-gray-50'>
                <img
                    className='h-full w-full rounded-t-2xl object-cover'
                    src={ultils.getFormatedImageUrl(image_url)}
                    alt={name}
                />
            </div>
            <div className='flex flex-1 flex-col justify-between gap-2 border-t px-4 py-3'>
                <h1
                    className='truncate text-base font-semibold text-gray-900 md:text-lg'
                    title={name}
                >
                    {name}
                </h1>
                <p className='text-sm font-bold text-primary md:text-base'>
                    {`Tạm tính ${ultils.getCurrencyFormat(price)}`}
                </p>
                <div className='flex items-center gap-2 text-xs text-gray-500 md:text-sm'>
                    <svg
                        className='h-4 w-4 text-blue-400'
                        viewBox='0 0 20 20'
                        fill='currentColor'
                        xmlns='http://www.w3.org/2000/svg'
                    >
                        <path d='M10 20a10 10 0 1 1 0-20 10 10 0 0 1 0 20zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-1-7.59V4h2v5.59l3.95 3.95-1.41 1.41L9 10.41z' />
                    </svg>
                    <span>{time}</span>
                </div>
            </div>
        </div>
    );
}

ServiceItem.propTypes = {
    className: PropTypes.string,
    itemData: PropTypes.object.isRequired,
};

export default ServiceItem;
