import React, { type PropsWithChildren } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
// import { Users } from 'lucide-react'
// import { Badge } from '../ui/badges

interface Props extends PropsWithChildren {
    title: string;
    icon: React.ReactNode;
}

const HeroStatCard = ({title, icon, children}: Props ) => {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                {/* <Users className="h-4 w-4 text-muted-foreground" /> */}
                {icon}
            </CardHeader>
            <CardContent>
                {children}
            </CardContent>
        </Card>
    )
}

export default HeroStatCard
