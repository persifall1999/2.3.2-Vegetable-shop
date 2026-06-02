import { AppShell } from "@mantine/core";
import Catalog from "../Modules/Catalog";
import Header from "../Modules/Header";


export default function CatalogPage() {
    return ( 
        <AppShell header={ {height: 59} } >
            <AppShell.Header>
                <Header/>
            </AppShell.Header>
            <AppShell.Main style={{ backgroundColor: '#F3F5FA' }}>
                <Catalog/>
            </AppShell.Main>
    </AppShell> 
    )
}