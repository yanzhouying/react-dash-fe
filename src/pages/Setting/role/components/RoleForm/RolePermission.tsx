import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Checkbox } from "@/components/ui/checkbox";

import { Label } from "@/components/ui/label";

import { menus } from "@/constants/menus";

import type { MenuInfo } from "@/constants/menus";

interface Props {

    menuCodes: string[];

    onChange: (codes: string[]) => void;

}

const menuOptions: MenuInfo[] = menus;


export default function RolePermission({

    menuCodes,

    onChange

}: Props) {

    const handleCheckedChange = (

        menuCode: string,

        checked: boolean

    ) => {

        if (checked) {

            if (menuCodes.includes(menuCode)) {

                return;

            }

            onChange([

                ...menuCodes,

                menuCode

            ]);

            return;

        }

        onChange(

            menuCodes.filter(

                code => code !== menuCode

            )

        );

    };

    return (

        <Card>

            <CardHeader>

                <CardTitle>

                    메뉴권한

                </CardTitle>

            </CardHeader>

            <CardContent>

                <div className="grid grid-cols-2 gap-4">

                    {
                        menuOptions.map(menu => {

                            const Icon = menu.icon;

                            const checkboxId = `role-menu-${menu.code}`;

                            return (

                                <div
                                    key={menu.code}
                                    className="flex items-center justify-between rounded-md border p-3"
                                >

                                    <div className="flex items-center gap-3">

                                        <Icon className="size-4 text-slate-500"/>

                                        <Label
                                            htmlFor={checkboxId}
                                            className="cursor-pointer"
                                        >
                                            {menu.title}
                                        </Label>

                                    </div>

                                    <Checkbox
                                        id={checkboxId}
                                        checked={menuCodes.includes(menu.code)}
                                        onCheckedChange={(checked)=>
                                            handleCheckedChange(
                                                menu.code,
                                                checked === true
                                            )
                                        }
                                    />

                                </div>

                            );

                        })
                    }

                </div>

            </CardContent>

        </Card>

    );

}
