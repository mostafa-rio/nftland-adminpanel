export function Navbar() {
  return (
    <nav className='flex items-center justify-between flex-wrap bg-teal-500 p-6'>
      <div className='flex items-center flex-shrink-0 text-white mr-6'>
        <svg className='ml-2' width='25' height='26' viewBox='0 0 44 46' fill='none' xmlns='http://www.w3.org/2000/svg'>
          <g id='Logo'>
            <g id='Symbol'>
              <path
                id='Oval'
                fillRule='evenodd'
                clipRule='evenodd'
                d='M7.95259 16.0652C12.3447 16.0652 15.9052 12.4688 15.9052 8.03258C15.9052 3.59631 12.3447 0 7.95259 0C3.5605 0 0 3.59631 0 8.03258C0 12.4688 3.5605 16.0652 7.95259 16.0652Z'
                fill='#FFF'
              />
              <path
                id='Oval_2'
                fillRule='evenodd'
                clipRule='evenodd'
                d='M34.4624 42.8399C38.8544 42.8399 42.4149 39.2436 42.4149 34.8074C42.4149 30.3711 38.8544 26.7748 34.4624 26.7748C30.0703 26.7748 26.5098 30.3711 26.5098 34.8074C26.5098 39.2436 30.0703 42.8399 34.4624 42.8399Z'
                fill='#FFF'
              />
              <path
                id='Oval_3'
                fillRule='evenodd'
                clipRule='evenodd'
                d='M34.2585 2.67831C29.7538 2.67831 26.102 6.36683 26.102 10.9169C26.102 15.4669 29.7538 19.1554 34.2585 19.1554C38.7632 19.1554 42.415 15.4669 42.415 10.9169C42.415 6.36683 38.7632 2.67831 34.2585 2.67831Z'
                fill='#FFF'
              />
              <path
                id='Oval_4'
                fillRule='evenodd'
                clipRule='evenodd'
                d='M8.15844 29.0411C3.65373 29.0411 0.00193787 32.7296 0.00193787 37.2796C0.00193787 41.8297 3.65373 45.5182 8.15844 45.5182C12.6632 45.5182 16.3149 41.8297 16.3149 37.2796C16.3149 32.7296 12.6632 29.0411 8.15844 29.0411Z'
                fill='#FFF'
              />
            </g>
          </g>
        </svg>

        <span className='font-semibold text-xl tracking-tight'>NFTLand</span>
      </div>
      <div className='block lg:hidden'>
        <button className='flex items-center px-3 py-2 border rounded text-teal-200 border-teal-400 hover:text-white hover:border-white'>
          <svg className='fill-current h-3 w-3' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'>
            <title>Menu</title>
            <path d='M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z' />
          </svg>
        </button>
      </div>
      <div className='w-full block flex-grow lg:flex lg:items-center lg:w-auto'>
        <div className='text-sm lg:flex-grow'>
          <a
            href='#responsive-header'
            className='block mt-4 lg:inline-block lg:mt-0 text-teal-200 hover:text-white mr-4'
          >
            ورود
          </a>
        </div>
        <div>
          <a
            href='#'
            className='inline-block text-sm px-4 py-2 leading-none border rounded text-white border-white hover:border-transparent hover:text-teal-500 hover:bg-white mt-4 lg:mt-0'
          >
            درخواست عضویت
          </a>
        </div>
      </div>
    </nav>
  );
}
