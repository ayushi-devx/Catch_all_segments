
export default async function blog({params}:any){
    const postid=(await params).blogId
    return <div>
        {/* yeh hme array m milega  */}
        {/* we get the array of all the subroutes */}
        blog page {JSON.stringify(postid)}
    </div>

}
/*

(auth)/user/page.tsx
(marketting)/user/page.tsx
this is not possible to have same folder c








*/