import "./index.css";

import {
  enableValidation,
  resetValidation,
  disableButton,
  settings,
} from "../scripts/validation.js";

import Api from "../utils/Api.js";

const api = new Api({
  baseUrl: "https://around-api.en.tripleten-services.com/v1",
  headers: {
    authorization: "d206a93f-7f70-4bc4-aba7-bea0dcb15f1f",
    "Content-Type": "application/json",
  },
});

const editProfileBtn = document.querySelector(".profile__edit-btn");

const editProfileModal = document.querySelector("#edit-profile-modal");

const editProfileForm = document.querySelector("#edit-profile-form");

const profileSubmitButton = editProfileForm.querySelector(".modal__submit-btn");

const editProfileCloseBtn = editProfileModal.querySelector(".modal__close-btn");

const newPostBtn = document.querySelector(".profile__add-btn");

const newPostModal = document.querySelector("#new-post-modal");

const newPostCloseBtn = newPostModal.querySelector(".modal__close-btn");

const nameInput = editProfileForm.querySelector("#profile-name-input");

const descriptionInput = editProfileForm.querySelector(
  "#profile-description-input",
);

const profileNameElement = document.querySelector(".profile__name");

const profileDescriptionElement = document.querySelector(
  ".profile__description",
);

const profileAvatarElement = document.querySelector(".profile__avatar");

const editAvatarBtn = document.querySelector(".profile__avatar-edit-btn");

const editAvatarModal = document.querySelector("#edit-avatar-modal");

const editAvatarForm = document.querySelector("#edit-avatar-form");

const avatarLinkInput = editAvatarForm.querySelector("#avatar-link-input");

const avatarSubmitBtn = editAvatarForm.querySelector(".modal__submit-btn");

const newPostForm = document.querySelector("#new-post-form");

const imageInput = newPostForm.querySelector("#card-image-input");

const captionInput = newPostForm.querySelector("#card-caption-input");

const previewModal = document.querySelector("#preview-modal");

const cardSubmitButton = newPostModal.querySelector(".modal__submit-btn");

const previewModalImage = previewModal.querySelector(".modal__image");

const previewModalCaption = previewModal.querySelector(".modal__caption");

const previewModalCloseBtn = previewModal.querySelector(".modal__close-btn");

const cardTemplate = document
  .querySelector("#card-template")

  .content.querySelector(".card");

const cardsList = document.querySelector(".cards__list");

const deleteCardModal = document.querySelector("#delete-card-modal");

const deleteCardForm = document.querySelector("#delete-card-form");

const deleteCardCancelBtn = deleteCardModal.querySelector(".modal__cancel-btn");

const deleteCardSubmitBtn = deleteCardForm.querySelector(".modal__submit-btn");

let selectedCard;
let selectedCardId;

function getCardElement(data) {
  const cardElement = cardTemplate.cloneNode(true);

  const cardTitleEl = cardElement.querySelector(".card__title");

  const cardImageEl = cardElement.querySelector(".card__image");

  cardTitleEl.textContent = data.name;

  cardImageEl.alt = data.name;

  cardImageEl.src = data.link;

  const cardLikeBtn = cardElement.querySelector(".card__like-button");

  if (data.isLiked) {
    cardLikeBtn.classList.add("card__like-button_active");
  }

  cardLikeBtn.addEventListener("click", () => {
    handleLikeCard(cardLikeBtn, data._id);
  });
  const cardDeleteBtn = cardElement.querySelector(".card__delete-button");

  cardDeleteBtn.addEventListener("click", () => {
    handleDeleteCard(cardElement, data);
  });

  cardImageEl.addEventListener("click", () => {
    previewModalImage.src = data.link;

    previewModalImage.alt = data.name;

    previewModalCaption.textContent = data.name;
    openModal(previewModal);
  });

  return cardElement;
}

let handleEscape;

let handleModalClick;

function openModal(modal) {
  modal.classList.add("modal_is-opened");

  handleEscape = function (evt) {
    if (evt.key === "Escape") {
      closeModal(modal);
    }
  };

  handleModalClick = function (evt) {
    if (
      evt.target === modal ||
      evt.target.classList.contains("modal__close-btn")
    ) {
      closeModal(modal);
    }
  };

  document.addEventListener("keydown", handleEscape);

  modal.addEventListener("click", handleModalClick);
}

function closeModal(modal) {
  modal.classList.remove("modal_is-opened");

  document.removeEventListener("keydown", handleEscape);

  modal.removeEventListener("click", handleModalClick);
}

function renderLoading(
  isLoading,
  button,
  defaultText = "Save",
  loadingText = "Saving...",
) {
  button.dataset.loading = String(isLoading);

  if (isLoading) {
    button.textContent = loadingText;
    button.disabled = true;
  } else {
    button.textContent = defaultText;
    button.disabled = false;
  }
}

function handleDeleteCard(cardElement, data) {
  selectedCard = cardElement;
  selectedCardId = data._id;

  openModal(deleteCardModal);
}

function handleDeleteSubmit(evt) {
  evt.preventDefault();

  const cardToDelete = selectedCard;
  const cardId = selectedCardId;

  renderLoading(true, deleteCardSubmitBtn, "Delete", "Deleting...");

  api
    .removeCard(cardId)
    .then(() => {
      cardToDelete.remove();
      closeModal(deleteCardModal);
      selectedCard = null;
      selectedCardId = null;
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      renderLoading(false, deleteCardSubmitBtn, "Delete");
    });
}

function handleLikeCard(cardLikeBtn, cardId) {
  const isLiked = cardLikeBtn.classList.contains("card__like-button_active");

  cardLikeBtn.disabled = true;

  const request = isLiked
    ? api.removeCardLike(cardId)
    : api.addCardLike(cardId);

  request
    .then((cardData) => {
      cardLikeBtn.classList.toggle(
        "card__like-button_active",
        cardData.isLiked,
      );
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      cardLikeBtn.disabled = false;
    });
}

deleteCardForm.addEventListener("submit", handleDeleteSubmit);

deleteCardCancelBtn.addEventListener("click", () => {
  closeModal(deleteCardModal);
});

editProfileBtn.addEventListener("click", function () {
  nameInput.value = profileNameElement.textContent;

  descriptionInput.value = profileDescriptionElement.textContent;

  resetValidation(editProfileModal, [nameInput, descriptionInput], settings);

  openModal(editProfileModal);
});

editProfileCloseBtn.addEventListener("click", function () {
  closeModal(editProfileModal);
});

editAvatarBtn.addEventListener("click", () => {
  editAvatarForm.reset();

  resetValidation(editAvatarForm, [avatarLinkInput], settings);

  disableButton(avatarSubmitBtn);

  openModal(editAvatarModal);
});

newPostBtn.addEventListener("click", function () {
  resetValidation(newPostModal, [imageInput, captionInput], settings);

  openModal(newPostModal);
});

newPostCloseBtn.addEventListener("click", function () {
  closeModal(newPostModal);
});

previewModalCloseBtn.addEventListener("click", function () {
  closeModal(previewModal);
});

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  const inputValues = {
    name: nameInput.value,
    about: descriptionInput.value,
  };

  renderLoading(true, profileSubmitButton);

  api
    .editUserInfo(inputValues)
    .then((userData) => {
      profileNameElement.textContent = userData.name;
      profileDescriptionElement.textContent = userData.about;

      closeModal(editProfileModal);
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      renderLoading(false, profileSubmitButton);
      profileSubmitButton.disabled = !editProfileForm.checkValidity();
    });
}

editProfileForm.addEventListener("submit", handleProfileFormSubmit);

function handleAddCardSubmit(evt) {
  evt.preventDefault();

  const inputValues = {
    name: captionInput.value,
    link: imageInput.value,
  };

  renderLoading(true, cardSubmitButton);

  api
    .addCard(inputValues)
    .then((cardData) => {
      const cardElement = getCardElement(cardData);
      cardsList.prepend(cardElement);
      newPostForm.reset();
      closeModal(newPostModal);
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      renderLoading(false, cardSubmitButton);
      cardSubmitButton.disabled = !newPostForm.checkValidity();
    });
}
newPostForm.addEventListener("submit", handleAddCardSubmit);

api
  .getAppInfo()
  .then(([userData, cards]) => {
    profileNameElement.textContent = userData.name;
    profileDescriptionElement.textContent = userData.about;
    profileAvatarElement.src = userData.avatar;
    profileAvatarElement.alt = userData.name;

    cards.forEach((item) => {
      const cardElement = getCardElement(item);
      cardsList.append(cardElement);
    });
  })
  .catch((err) => {
    console.error(err);
  });

function handleAvatarFormSubmit(evt) {
  evt.preventDefault();

  const inputValues = {
    avatar: avatarLinkInput.value,
  };

  renderLoading(true, avatarSubmitBtn);

  api
    .editAvatar(inputValues)
    .then((userData) => {
      profileAvatarElement.src = userData.avatar;

      editAvatarForm.reset();

      closeModal(editAvatarModal);
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      renderLoading(false, avatarSubmitBtn);
      avatarSubmitBtn.disabled = !editAvatarForm.checkValidity();
    });
}

editAvatarForm.addEventListener("submit", handleAvatarFormSubmit);

enableValidation(settings);
