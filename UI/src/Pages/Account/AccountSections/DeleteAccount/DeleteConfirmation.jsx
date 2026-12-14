import { useState, useEffect } from "react"
import axios from "axios"

import { useNavigate } from "react-router"
import DeleteConfirmationPassword from "./DeleteConfirmationPassword"

const DeleteConfirmation = ({ showDeleteModal, setShowDeleteModal, email, onDeleted }) => {

    const navigate = useNavigate()

    const [step, setStep] = useState('confirm') // 'confirm' | 'password'
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [deleting, setDeleting] = useState(false)


    const [deleteText, setDeleteText] = useState('')

    const closeDeleteModal = () => {
        setShowDeleteModal(false)
        setDeleteText('')
        setStep('confirm')
        setPassword('')
        setError('')
    }

    const handleDeleteAccount = async (e) => {
        
        console.log("Email:", email);
        console.log("Password entered:", !!password);

        e.preventDefault()
        setDeleting(true)
        setError('')
        try {
            await axios.delete('http://localhost:8080/users/deleteAccount', {
                data: { email, password },
            })
            localStorage.removeItem('userName')
            localStorage.removeItem('userEmail')
            onDeleted?.()
            closeDeleteModal()
            navigate('/', { replace: true })
        } catch (err) {
            setError(err.response?.data || "Couldn't delete your account. Please try again.")

        } finally {
            setPassword('')
            setDeleting(false)
        }
    }

    return (
        <>
            {
                showDeleteModal && (
                    <div className="account-modal-overlay" onClick={deleting ? undefined : closeDeleteModal}>

                        {step === 'confirm' && (

                            <div
                                className="account-modal"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="delete-title"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <h3 id="delete-title">Delete your account?</h3>
                                <p>
                                    This will permanently delete your profile, order history and saved details.
                                    This action cannot be undone.
                                </p>
                                <label className="account-field">
                                    <span>Type <strong>{localStorage.getItem('userName')}</strong> to confirm</span>
                                    <input
                                        type="text"
                                        placeholder="Enter your UserName"
                                        value={deleteText}
                                        onChange={(e) => setDeleteText(e.target.value)}
                                    />
                                </label>
                                <div className="account-modal-actions">
                                    <button type="button" className="account-btn account-btn-outline" onClick={closeDeleteModal}>
                                        Cancel
                                    </button>
                                    <button
                                        type="button"
                                        className="account-btn account-btn-danger"
                                        disabled={deleteText !== localStorage.getItem('userName')}
                                        onClick={() => setStep('password')}
                                    >
                                        Continue
                                    </button>
                                </div>
                            </div>
                        )}
                        <DeleteConfirmationPassword
                            step={step}
                            setPassword={setPassword}
                            setStep={setStep}
                            setError={setError}
                            deleting={deleting}
                            password={password}
                            handleDeleteAccount={handleDeleteAccount}
                            error={error}
                        />
                    </div>
                )
            }
        </>)

}

export default DeleteConfirmation;