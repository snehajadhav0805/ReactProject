import './TopMenu.css';


function TopMenu(){
    return <div className='top-menu' >
        <div className='top-menu-left' >
            <ul className='top-menu-list'>
                <li>
                    call Back 
                </li>
                <li>
                   Live chat 
                </li>
            </ul>
        </div>
        <div className="top-menu-right" >
            <ul className='top-menu-list'>
                <li>
                    Help 
                </li>
                <li>
                    Info centre
                </li>
                <li>
                    <a href='#' >Investor Relations</a>
                </li>
                <li>
                    Become an advisor 
                </li>
            </ul>
            <button >Login </button>

        </div>

    </div>;
}
export default TopMenu;