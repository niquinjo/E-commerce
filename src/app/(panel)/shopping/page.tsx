import getSession from '@/lib/getSession';
import { redirect } from 'next/navigation';

export default async function Shopping() {
  const session = await getSession();

  if(!session){
    redirect('/ ')
  }

  return (
    <div>
      <h1>pagina comprar </h1>
    </div>
  )
}