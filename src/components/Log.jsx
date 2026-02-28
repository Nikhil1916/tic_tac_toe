export default function Log({logs = []}) {
    return (
        <ol id="log">
            {
                logs.map((_,idx)=>{
                    return (
                        <li key={`${_.square.rowIdx}${_.square.colIdx}`}>{_.player} selected {_.square.rowIdx+" "+_.square.colIdx}</li>
                    )
                })
            }
        </ol>
    )
}