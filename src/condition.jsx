export default function Condition () {
    const datas = [
        {name:'shifat',age:56},
        {name:'kalam',age:86},
        {name:'rofiq',age:58},
        {name:'sristy',age:45},
        {name:'hamid',age:51}

    ]
    const filterdatas = datas.filter(data => data.age>50)
    return (
        <table>
            {filterdatas.map(data => (  <tr className="list"> Name : {data.name}  Age : {data.age}</tr>))}
          
        </table>
    )
}