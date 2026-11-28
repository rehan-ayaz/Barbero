import {
    barberoArticleContent,
    barberoArticleIntro,
    barberoComments,
    barberoPopularTags,
    barberoRelatedPosts,
} from '../../../data/blog';
import { barberoClearFieldError, barberoSubmitForm } from '../../../utils/forms';
import { getBarberoRoute } from '../../../routes/routes';

const blogPath = getBarberoRoute('blog').path;

function BarberoCommentForm() {
    return (
        <div id="comment-form-wrapper">
            <h4>Leave a Comment</h4>
            <div className="barbero-comment-form-holder">
                <form
                    id="contact_form"
                    data-barbero-form=""
                    name="form1"
                    className="barbero-form-border"
                    method="post"
                    action="#"
                    noValidate
                    onSubmit={barberoSubmitForm}
                >
                    <label htmlFor="name">
                        Name <span className="barbero-req">*</span>
                    </label>{' '}
                    <input
                        type="text"
                        name="name"
                        id="name"
                        className="form-control"
                        required
                        onInput={barberoClearFieldError}
                    />
                    <div id="error_name" data-barbero-feedback="name" role="alert" className="barbero-error">
                        Please enter your name
                    </div>
                    <label htmlFor="email">
                        Email <span className="barbero-req">*</span>
                    </label>{' '}
                    <input
                        type="email"
                        name="email"
                        id="email"
                        className="form-control"
                        required
                        onInput={barberoClearFieldError}
                    />
                    <div id="error_email" data-barbero-feedback="email" role="alert" className="barbero-error">
                        Please enter a valid email address
                    </div>
                    <label htmlFor="message">
                        Message <span className="barbero-req">*</span>
                    </label>
                    <textarea
                        cols="10"
                        rows="10"
                        name="message"
                        id="message"
                        className="form-control"
                        required
                        onInput={barberoClearFieldError}
                    />
                    <div id="error_message" data-barbero-feedback="message" role="alert" className="barbero-error">
                        Please enter your message
                    </div>
                    <div id="mail_success" data-barbero-feedback="success" role="status" className="barbero-success">
                        Thank you. Your comment has been posted.
                    </div>
                    <p id="btnsubmit">
                        <input type="submit" id="send" defaultValue="Send" className="barbero-btn-main" />
                    </p>
                </form>
            </div>
        </div>
    );
}

function BarberoCommentItem({ author, date, avatar, text, replies = [] }) {
    return (
        <li>
            <div className="barbero-avatar">
                <img src={avatar} alt={`${author} avatar`} width={500} height={500} loading="lazy" decoding="async" />
            </div>
            <div className="barbero-comment-info">
                <span className="barbero-comment-name">{author}</span>{' '}
                <span className="barbero-comment-date barbero-id-color">{date}</span>{' '}
                <span className="barbero-comment-reply">
                    <a href="#comment-form-wrapper">Reply</a>
                </span>
                <div className="clearfix" />
            </div>
            <div className="barbero-comment">{text}</div>
            {replies.length > 0 && (
                <ol>
                    {replies.map((reply) => (
                        <BarberoCommentItem key={reply.id} {...reply} />
                    ))}
                </ol>
            )}
        </li>
    );
}

function BarberoComments() {
    const totalComments = barberoComments.reduce((count, comment) => count + 1 + (comment.replies?.length ?? 0), 0);

    return (
        <div id="blog-comment">
            <h4>Comments ({totalComments})</h4>
            <div className="barbero-spacer-half" />
            <ol>
                {barberoComments.map((comment) => (
                    <BarberoCommentItem key={comment.id} {...comment} />
                ))}
            </ol>
            <div className="barbero-spacer-single" />
            <BarberoCommentForm />
        </div>
    );
}

function BarberoArticleSidebar() {
    return (
        <div className="col-lg-4">
            <div className="barbero-widget barbero-widget-post">
                <h3>Related Posts</h3>
                {barberoRelatedPosts.map(({ id, image, href, title, date }) => (
                    <div key={id} className="barbero-related-post mb-4">
                        <img
                            src={image}
                            className="barbero-w-70px barbero-abs rounded-2"
                            alt={title}
                            width={70}
                            height={70}
                            loading="lazy"
                            decoding="async"
                        />
                        <div className="barbero-ms-90px">
                            <h4 className="barbero-hs-5 mb-0">
                                <a href={href} className="text-white text-decoration-none">
                                    {title}
                                </a>
                            </h4>
                            <div>
                                <div className="d-inline barbero-fs-14">
                                    <i className="icofont-ui-calendar barbero-id-color me-2" /> <span>{date}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="barbero-widget barbero-widget-tags">
                <h3>Popular Tags</h3>
                <ul>
                    {barberoPopularTags.map((tag) => (
                        <li key={tag}>
                            <a href={blogPath}>{tag}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export function BarberoArticleSection() {
    const { leadParagraph, coverImage, steps, closingParagraph } = barberoArticleContent;

    return (
        <section>
            <div className="container">
                <div className="row gx-5">
                    <div className="col-lg-8">
                        <div className="barbero-blog-read">
                            <p>{leadParagraph}</p>
                            <img
                                src={coverImage}
                                className="w-100 mb-4 rounded-1"
                                alt={barberoArticleIntro.title}
                                width={1254}
                                height={1254}
                                loading="eager"
                                decoding="async"
                            />
                            <ol className="barbero-ol-style-1">
                                {steps.map(({ title, text }) => (
                                    <li key={title}>
                                        <h4>{title}</h4>
                                        <p>{text}</p>
                                    </li>
                                ))}
                            </ol>
                            <p>{closingParagraph}</p>
                        </div>
                        <div className="barbero-spacer-single" />
                        <BarberoComments />
                    </div>
                    <BarberoArticleSidebar />
                </div>
            </div>
        </section>
    );
}
