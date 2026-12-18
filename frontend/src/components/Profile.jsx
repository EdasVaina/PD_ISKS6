export default function Profile() {
    return (
        <div className="card card-border w-96">
            <div className="card-body flex flex-row items-center gap-3">
                <div className="avatar shrink-0">
                    <div className="ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
                        <img
                            alt="Profilio nuotrauka"
                            src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp"
                        />
                    </div>
                </div>
                <div>
                    <h2 className="card-title">John CTF</h2>
                    <p>
                        CTF myletojas John Doe tikiuosi kazkam idomus bus mano blogai
                    </p>
                </div>

            </div>
        </div>
    )
}
