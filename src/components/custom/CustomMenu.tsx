import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@radix-ui/react-navigation-menu'
import { Link, useLocation } from 'react-router'
import { cn } from '@/lib/utils';

const CustomMenu = () => {

    const {pathname} = useLocation();

    const isActive = (path: string) => {
        return pathname === path;
    }

    return (
        <NavigationMenu className='py-5'>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuLink asChild
                    className={cn(isActive('/') && 'bg-slate-500 ', 'p-2 rounded-md')}>
                        <Link to="/">Home</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild 
                    className={cn(isActive('/search') && 'bg-slate-500 rounded-md', 'p-2 rounded-md')}>
                        <Link to="/search">Buscar SuperHeroes</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    )
}

export default CustomMenu
