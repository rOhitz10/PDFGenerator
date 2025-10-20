export default function Footer({data}){
  return (
    <footer className="mt-10 pb-10 pt-6 text-sm text-gray-700 border-t px-8">
      <div className="grid md:grid-cols-3 gap-4 items-center mx-auto">
        <div>
          <p className="font-semibold">Vigovia Tech Pvt. Ltd</p>
          <p>Registered Office: Hd-109 Cinnabar Hills, Links Business Park, Karnataka, India.</p>
        </div>
        <div>
          <p><span className="font-semibold">Phone:</span> {data.phone}</p>
          <p><span className="font-semibold">Email ID:</span> {data.email}</p>
          <p><span className="font-semibold">CIN:</span> {data.cin}</p>
        </div>
        <div>
          <img src="/images/Logo.png" alt="Logo" />
        </div>
      </div>
    </footer>
  )
}
